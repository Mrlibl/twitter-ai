if [ $# -eq 0 ]
then 
    pushmessage=$(date "+%Y-%m-%d")
    time=$(date "+%Y-%m-%d %H:%M:%S")
else
    pushmessage="$*"
    time=$(date "+%Y-%m-%d %H:%M:%S")
fi
echo "${time}===>${pushmessage}"
git status;
git add -A;
git commit -m "${time}===>${pushmessage}";
git push;